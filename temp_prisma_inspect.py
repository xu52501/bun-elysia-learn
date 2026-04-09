from pathlib import Path
text = Path('node_modules/prisma/build/index.js').read_text()
for i, line in enumerate(text.splitlines(), 1):
    if 'types' in line and ('require' in line or 'from' in line):
        print(i, line)
        break
