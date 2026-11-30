# משימת Python: שנו את הכותרת לכותרת האישית שבמשימה.
TITLE = "קטלוג עוגות"
# מספר הרשומות שהשרת מבקש מהמסד.
MAX_ITEMS = 10

def build_title(section_name, developer_name):
    return f"{section_name} | בפיתוח של {developer_name}"

TITLE = build_title("lamis","cakes catalog")
MAX_ITEMS = 4