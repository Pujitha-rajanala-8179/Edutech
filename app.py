from flask import Flask, render_template

app = Flask(__name__)

# Main Pages
@app.route("/")
@app.route("/home")
@app.route("/home.html")
def home():
    return render_template("home.html")

@app.route("/login")
@app.route("/login.html")
def login():
    return render_template("login.html")

@app.route("/videos")
@app.route("/videos.html")
def videos():
    return render_template("videos.html")

@app.route("/quizzes")
@app.route("/quizzes.html")
def quizzes():
    return render_template("quizzes.html")

@app.route("/about")
@app.route("/about.html")
def about():
    return render_template("about.html")

@app.route("/roadmaps")
@app.route("/roadmaps.html")
def roadmaps():
    return render_template("roadmaps.html")

# Course Pages
@app.route("/html")
@app.route("/html.html")
def html_course():
    return render_template("html.html")

@app.route("/css")
@app.route("/css.html")
def css_course():
    return render_template("css.html")

@app.route("/js")
@app.route("/js.html")
def js_course():
    return render_template("js.html")

@app.route("/python")
@app.route("/python.html")
def python_course():
    return render_template("python.html")

@app.route("/c")
@app.route("/c.html")
def c_course():
    return render_template("c.html")

@app.route("/react")
@app.route("/react.html")
def react_course():
    return render_template("react.html")

# Quiz Pages
@app.route("/html-quiz")
@app.route("/html-quiz.html")
def html_quiz():
    return render_template("html-quiz.html")

@app.route("/css-quiz")
@app.route("/css-quiz.html")
def css_quiz():
    return render_template("css-quiz.html")

@app.route("/js-quiz")
@app.route("/js-quiz.html")
def js_quiz():
    return render_template("js-quiz.html")

@app.route("/python-quiz")
@app.route("/python-quiz.html")
def python_quiz():
    return render_template("python-quiz.html")

@app.route("/c-quiz")
@app.route("/c-quiz.html")
def c_quiz():
    return render_template("c-quiz.html")

@app.route("/react-quiz")
@app.route("/react-quiz.html")
def react_quiz():
    return render_template("react-quiz.html")

@app.route("/cpp-quiz")
@app.route("/cpp-quiz.html")
def cpp_quiz():
    return render_template("cpp-quiz.html")

@app.route("/java-quiz")
@app.route("/java-quiz.html")
def java_quiz():
    return render_template("java-quiz.html")

@app.route("/sql-quiz")
@app.route("/sql-quiz.html")
def sql_quiz():
    return render_template("sql-quiz.html")

if __name__ == "__main__":
    app.run(debug=True)
