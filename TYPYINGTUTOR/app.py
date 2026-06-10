from flask import Flask, render_template, request
import random

app = Flask(__name__)

def load_prompts():
    with open("prompts.txt", "r") as f:
        return [line.strip() for line in f if line.strip()]

@app.route("/")
def home():
    return render_template("home.html")

@app.route("/test", methods=["POST"])
def test():
    level = int(request.form["level"])
    prompts = load_prompts()

    # 5 levels (harder sentences)
    if level == 1:
        text = random.choice(prompts[0:3])
    elif level == 2:
        text = random.choice(prompts[3:6])
    elif level == 3:
        text = random.choice(prompts[6:9])
    elif level == 4:
        text = random.choice(prompts[9:12])
    else:
        text = random.choice(prompts[12:])

    return render_template("test.html", text=text)

@app.route("/result")
def result():
    wpm = request.args.get("wpm")
    accuracy = request.args.get("accuracy")
    return render_template("result.html", wpm=wpm, accuracy=accuracy)

if __name__ == "__main__":
    app.run(debug=True)