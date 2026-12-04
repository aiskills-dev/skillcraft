import json, pathlib, re, unittest
ROOT = pathlib.Path(__file__).resolve().parents[1]

class Examples(unittest.TestCase):
    def test_each_example_has_valid_script_and_scenes(self):
        for d in sorted((ROOT / "examples").iterdir()):
            if not d.is_dir():
                continue
            data = json.loads((d / "script.json").read_text())
            sents = data["sentences"]
            self.assertTrue(sents, d.name)
            self.assertTrue(all(s["text"].strip() for s in sents), d.name)
            self.assertTrue((d / "scenes.js").read_text().strip(), d.name)

    def test_no_background_pulse_in_audio(self):
        src = (ROOT / "skillcraft" / "audio.py").read_text()
        self.assertIn("music=mus*0", src)  # pad off: see docs/techniques.md

if __name__ == "__main__":
    unittest.main()
