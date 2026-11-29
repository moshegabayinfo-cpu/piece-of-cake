import unittest
from unittest.mock import patch

# בדיקות יחידה אינן תלויות במסד זמין.
with patch('db.initialize'):
    from app import app, FEATURES

class ApplicationTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_home_lists_all_seven_areas(self):
        response = self.client.get('/')
        self.assertEqual(response.status_code, 200)
        for feature in FEATURES:
            self.assertIn(f'/feature/{feature}', response.text)

    @patch('db.get_items', return_value=[{'slug': 'first', 'name': '<script>alert(1)</script>', 'price': 80}])
    def test_each_template_renders_and_escapes_database_text(self, query):
        for feature in FEATURES:
            response = self.client.get('/feature/' + feature)
            self.assertEqual(response.status_code, 200)
            self.assertIn('&lt;script&gt;', response.text)
            self.assertNotIn('<script>alert(1)</script>', response.text)

    def test_unknown_area_and_asset_are_rejected(self):
        self.assertEqual(self.client.get('/feature/unknown').status_code, 404)
        self.assertEqual(self.client.get('/feature-assets/cakes/data.sql').status_code, 404)

    @patch('db.get_items', return_value=[])
    def test_proxy_prefix_is_preserved_in_links(self, query):
        response = self.client.get('/feature/cakes', headers={'X-Forwarded-Prefix': '/preview/lamis'})
        self.assertIn('/preview/lamis/feature-assets/cakes/script.js', response.text)

if __name__ == '__main__':
    unittest.main()
