# משימת Python: שנו את הכותרת לכותרת האישית שבמשימה.
TITLE = "מארזי מתנה — הבחירה של לוסיאן"
# מספר הרשומות שהשרת מבקש מהמסד.
MAX_ITEMS = 10
def build_title(section_name, developer_name):
    return f"{section_name} | בפיתוח של {developer_name}"

TITLE = build_title("מארזי מתנה", "לוסיאן")
MAX_ITEMS = 4