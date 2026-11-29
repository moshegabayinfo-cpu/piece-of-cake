"""גם בסביבת הענן טוענים את ערכי התצוגה מהקבצים שבאימג'.
ב־Compose מקומי env_file כבר הזריק אותם; ערך קיים מקבל עדיפות.
סיסמת המסד מגיעה מהשרת בלבד, ולא מהקבצים האלה.
"""
import os
from pathlib import Path

for file in Path('/app/features').glob('*/docker.env'):
    allowed_key = file.parent.name.upper() + '_BANNER'
    for line in file.read_text(encoding='utf-8').splitlines():
        key, separator, value = line.partition('=')
        if separator and key.strip() == allowed_key:
            os.environ.setdefault(allowed_key, value.strip())

os.execvp('gunicorn', ['gunicorn', '--bind', '0.0.0.0:8000', '--workers', '1',
                     '--threads', '4', '--access-logfile', '-', 'app:app'])
