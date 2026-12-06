"""Analyze a reference or raw video for motion-graphics work.

Outputs (in --out):
  meta.txt            duration, resolution, fps
  scenes.txt          hard-cut times
  sheet_XX.jpg        timestamped contact sheets (default 2 fps)
  zoom_<t>.jpg        10 fps close-up sheets for --zoom start:len windows
  audio.txt           BPM, beat grid, accent hits, loudness, voice presence (needs librosa)

Requires: pip install imageio-ffmpeg   (optional: pip install librosa)
Usage:
  python analyze_video.py input.mp4 --out analysis
  python analyze_video.py input.mp4 --out analysis --fps 4 --zoom 12.2:1.6 --zoom 37:2
  python analyze_video.py music.mp3 --out analysis --audio-only
"""
import argparse, os, re, subprocess, sys, shutil, tempfile


def ffmpeg_exe():
    exe = shutil.which("ffmpeg")
    if exe:
        return exe
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        sys.exit("ffmpeg not found. Run: pip install imageio-ffmpeg")


def font_path():
    for p in ("C:/Windows/Fonts/arial.ttf", "/System/Library/Fonts/Supplemental/Arial.ttf",
              "/Library/Fonts/Arial.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        if os.path.exists(p):
            return p.replace(":", "\\:")
    return None


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")


def probe(ff, src):
    err = run([ff, "-hide_banner", "-i", src]).stderr
    dur = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err)
    secs = int(dur[1]) * 3600 + int(dur[2]) * 60 + float(dur[3]) if dur else 0.0
    vid = re.search(r"Video: .*?, (\d{2,5})x(\d{2,5}).*?, ([\d.]+) fps", err)
    w, h, fps = (int(vid[1]), int(vid[2]), float(vid[3])) if vid else (0, 0, 0.0)
    return secs, w, h, fps, err


def drawtext(size):
    fp = font_path()
    font = f"fontfile='{fp}':" if fp else ""
    return (f"drawtext={font}text='%{{pts\\:hms}}':x=4:y=4:fontsize={size}:"
            "fontcolor=yellow:box=1:boxcolor=black@0.7")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("--out", default="analysis")
    ap.add_argument("--fps", type=float, default=2.0, help="contact sheet sample rate")
    ap.add_argument("--scene", type=float, default=0.25, help="scene-cut threshold")
    ap.add_argument("--zoom", action="append", default=[], help="start:length seconds, 10 fps close-up")
    ap.add_argument("--audio-only", action="store_true")
    a = ap.parse_args()

    ff = ffmpeg_exe()
    os.makedirs(a.out, exist_ok=True)
    secs, w, h, fps, _ = probe(ff, a.src)
    with open(os.path.join(a.out, "meta.txt"), "w") as f:
        f.write(f"duration={secs:.2f}s size={w}x{h} fps={fps}\n")
    print(f"duration={secs:.2f}s size={w}x{h} fps={fps}")

    if not a.audio_only and w:
        portrait = h > w
        tile_w = 200 if portrait else 360
        grid = "7x3" if portrait else "5x4"
        # scene cuts
        err = run([ff, "-hide_banner", "-i", a.src, "-vf", f"select='gt(scene,{a.scene})',showinfo",
                   "-an", "-f", "null", "-"]).stderr
        cuts = [float(x) for x in re.findall(r"pts_time:([\d.]+)", err)]
        with open(os.path.join(a.out, "scenes.txt"), "w") as f:
            f.write("\n".join(f"{c:.2f}" for c in cuts))
        print("scene cuts:", [round(c, 2) for c in cuts])
        # contact sheets
        vf = f"fps={a.fps},scale={tile_w}:-2,{drawtext(16)},tile={grid}:padding=4"
        run([ff, "-hide_banner", "-loglevel", "error", "-y", "-i", a.src, "-vf", vf,
             os.path.join(a.out, "sheet_%02d.jpg")])
        # close-ups
        for z in a.zoom:
            start, length = (float(x) for x in z.split(":"))
            zw = 170 if portrait else 300
            zg = "10x2" if portrait else "5x4"
            vf = (f"fps=10,scale={zw}:-2,setpts=PTS+{start}/TB,{drawtext(14)},tile={zg}:padding=3")
            run([ff, "-hide_banner", "-loglevel", "error", "-y", "-ss", str(start), "-t", str(length),
                 "-i", a.src, "-vf", vf, "-frames:v", "1", os.path.join(a.out, f"zoom_{start:g}.jpg")])
        print("sheets written to", a.out)

    # audio
    try:
        import numpy as np
        import librosa
    except ImportError:
        print("librosa not installed: skipping audio analysis (pip install librosa)")
        return
    tmp = os.path.join(tempfile.mkdtemp(), "a.wav")
    run([ff, "-hide_banner", "-loglevel", "error", "-y", "-i", a.src, "-vn", "-ac", "1", "-ar", "16000", tmp])
    if not os.path.exists(tmp):
        print("no audio stream")
        return
    y, sr = librosa.load(tmp, sr=16000)
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
    bt = librosa.frames_to_time(beats, sr=sr)
    env = librosa.onset.onset_strength(y=y, sr=sr)
    ft = librosa.times_like(env, sr=sr)
    pk = librosa.util.peak_pick(env, pre_max=15, post_max=15, pre_avg=15, post_avg=15,
                                delta=env.std() * 1.5, wait=10)
    rms = librosa.feature.rms(y=y, frame_length=8000, hop_length=8000)[0]
    db = 20 * np.log10(rms + 1e-9)
    f0, vflag, _ = librosa.pyin(y, fmin=70, fmax=400, sr=sr, frame_length=1024, hop_length=320)
    t = librosa.times_like(f0, sr=sr, hop_length=320)
    voiced = [round(float(np.mean(vflag[(t >= s) & (t < s + 1)])), 2) for s in range(int(len(y) / sr) + 1)]
    bpm = float(np.atleast_1d(tempo)[0])
    lines = [
        f"bpm~{bpm:.1f} beat_interval={np.median(np.diff(bt)):.3f}s first_beat={bt[0]:.2f}s" if len(bt) > 1 else f"bpm~{bpm:.1f}",
        "beats: " + ", ".join(f"{b:.2f}" for b in bt),
        "accent_hits: " + ", ".join(f"{x:.2f}" for x in ft[pk]),
        "loudness_db_per_0.5s: " + ", ".join(str(int(round(d))) for d in db),
        "voiced_ratio_per_1s (music+voice estimate): " + ", ".join(map(str, voiced)),
    ]
    with open(os.path.join(a.out, "audio.txt"), "w") as f:
        f.write("\n".join(lines))
    print("\n".join(lines[:1] + [lines[2]]))


if __name__ == "__main__":
    main()
