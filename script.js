/* Reset */

* { margin: 0; padding: 0; box-sizing: border-box; font-family: Arial, sans-serif; }

body { line-height: 1.6; background: #f4f4f9; color: #333; }

/* Navbar */

nav {

  position: fixed;

  top: 0; left: 0; width: 100%;

  background: #222; color: #fff;

  display: flex; justify-content: space-between; align-items: center;

  padding: 15px 50px; z-index: 1000;

}

nav a { color: #fff; margin: 0 15px; text-decoration: none; transition: 0.3s; }

nav a:hover { color: black; }

/* Hero */

header {

  height: 100vh;

  background: url('https://picsum.photos/1600/900?blur') center/cover no-repeat;

  display: flex; justify-content: center; align-items: center; flex-direction: column;

  color: white; text-align: center; padding: 0 20px;

}

header h1 { font-size: 3rem; margin-bottom: 20px; }

header p { font-size: 1.2rem; margin-bottom: 30px; }

header button {

  padding: 10px 20px; border: none; background: #00adb5; color: white; font-size: 1rem;

  border-radius: 5px; cursor: pointer; transition: 0.3s;

}

header button:hover { background: #007f89; }

/* Sections */

section { padding: 80px 20px; max-width: 1000px; margin: auto; }

section h2 { text-align: center; margin-bottom: 40px; font-size: 2rem; }

/* About */

#about p { text-align: center; font-size: 1.1rem; max-width: 700px; margin: auto; }

/* Projects */

.projects {

  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

  gap: 20px;

}

.project {

  background: white; padding: 20px; border-radius: 10px; box-shadow: 0 4px 8px rgba(0,0,0,0.1);

  transition: transform 0.3s;

}

.project:hover { transform: translateY(-5px); }

.project img { width: 100%; border-radius: 10px; margin-bottom: 10px; }

/* Contact */

form {

  display: flex; flex-direction: column; max-width: 600px; margin: auto;

}

input, textarea {

  margin-bottom: 15px; padding: 10px; border: 1px solid #ccc; border-radius: 5px;

}

button[type="submit"] {

  background: #00adb5; color: white; border: none; padding: 12px;

  cursor: pointer; border-radius: 5px;

}

button[type="submit"]:hover { background: #007f89; }

/* Footer */

footer {

  text-align: center; padding: 20px; background: #222; color: #fff; margin-top: 30px;

}