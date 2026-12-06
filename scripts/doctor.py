"""Check that everything the rox-motion-graphics workflow needs is present. Usage: python doctor.py"""
import os, shutil, subprocess, sys

def ok(name, good, hint=""):
    print(("  OK   " if good else "  MISS ") + name + ("" if good else "  -> " + hint))
    return good

def ver(cmd):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, shell=(os.name == "nt")).stdout.strip().splitlines()[0]
    except Exception:
        return ""

home = os.path.expanduser("~/.claude/skills")
print("tools")
ok("node >= 22", ver(["node", "--version"]).lstrip("v").split(".")[0].isdigit() and int(ver(["node", "--version"]).lstrip("v").split(".")[0]) >= 22, "install Node 22+")
ff = shutil.which("ffmpeg")
if not ff:
    try:
        import imageio_ffmpeg; ff = imageio_ffmpeg.get_ffmpeg_exe()
    except ImportError:
        pass
ok("ffmpeg", bool(ff), "pip install imageio-ffmpeg  (or install ffmpeg and put it on PATH)")
ok("ffprobe (cinetic `frames.mjs check`)", bool(shutil.which("ffprobe")), "install a full ffmpeg build")
try:
    import librosa; ok("librosa (beat analysis)", True)
except ImportError:
    ok("librosa (beat analysis)", False, "pip install librosa")
print("skills in", home)
for s, hint in [("rox-motion-graphics", "npx skills add ronitrai27/Rox_motion-graphics -g -a claude-code -y"),
                ("remotion-best-practices", "npx skills add remotion-dev/skills -g -a claude-code -y"),
                ("cinetic", "npx skills add Leonxlnx/cinetic -g -a claude-code -y"),
                ("real-sfx", "optional: unzip real-sfx.skill into ~/.claude/skills/")]:
    ok(s, os.path.isdir(os.path.join(home, s)), hint)
print("network: Openverse needs no key; if node fetch fails on Windows set NODE_OPTIONS=--dns-result-order=ipv4first")
