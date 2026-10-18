from pathlib import Path
import hashlib
r = Path(__file__).resolve().parent
data = b''.join(p.read_bytes() for p in sorted(r.glob('emblem.png.part*')))
assert hashlib.sha256(data).hexdigest() == 'a697d28378b8d554de6c9011da92a4a20ce0f05e9de30a4cbfcd3ea89df6e707', 'Original artwork checksum mismatch'
(r / 'emblem.png').write_bytes(data)
print(r / 'emblem.png')
