"""Pruebas HTTP locales sin escrituras en MySQL."""
import json
import unittest
from urllib.request import Request, urlopen
from urllib.error import HTTPError

BASE = "http://127.0.0.1:8000"
HEADER = "Rank,Name,Platform,Year,Genre,Publisher,NA_Sales,EU_Sales,JP_Sales,Other_Sales,Global_Sales\n"
ROW = "1,Juego,PC,2000,Action,Studio,1,2,3,4,10\n"


def call(path, csv=None):
    req = Request(BASE + path)
    if csv is not None:
        req.add_header("Content-Type", "multipart/form-data; boundary=testDV")
        req.data = ('--testDV\r\nContent-Disposition: form-data; name="file"; filename="test.csv"'
                    '\r\nContent-Type: text/csv\r\n\r\n' + csv + '\r\n--testDV--\r\n').encode()
    with urlopen(req, timeout=30) as response:
        return json.load(response)


class LocalApi(unittest.TestCase):
    def test_upload(self):
        data = call("/datasets/upload", HEADER + ROW)["data"]
        self.assertEqual((data["rows"], data["columns"]), (1, 11))

    def test_clean(self):
        csv = HEADER + ROW * 2 + ROW.replace("2000", "error")
        self.assertEqual(call("/datasets/clean", csv)["data"]["after"]["rows"], 1)
        for param in ("remove_missing", "remove_duplicates", "validate_types"):
            result = call("/datasets/clean?" + param + "=false", csv)
            self.assertEqual(result["data"]["after"]["rows"], 2)

    def test_summary(self):
        result = call("/analytics/summary", HEADER + ROW)
        self.assertEqual(result["data"]["summary"]["global_sales"], 10)

    def test_invalid(self):
        for path, csv, status in [("/datasets/upload", "a,b\n1,2", 400),
                                  ("/analytics/summary/-1", None, 404)]:
            with self.assertRaises(HTTPError) as error:
                call(path, csv)
            self.assertEqual(error.exception.code, status)

    def test_mysql(self):
        datasets = call("/datasets/")["datasets"]
        if not datasets:
            self.skipTest("Se necesita un dataset almacenado")
        current = datasets[0]
        path = "/analytics/summary/" + str(current["id"])
        data = call(path)["data"]
        self.assertEqual(data["summary"]["total_records"], current["total_rows"])
        self.assertEqual(call(path + "?year=-1")["data"]["summary"]["total_records"], 0)
