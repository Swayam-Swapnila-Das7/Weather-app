<div style="display: flex;justify-content: center;align-items: center;">
	<img src="./static/favicon/favicon.png" height=100px>
	<h1 style="font-size: 48px;padding-top: 40px;">WEATHER APP</h1>
</div>
<p style="text-align: center;">Build with python flask fremework and powered by OpenMeteo & waitress is used as the WSGI server</p>

<h2>Requirements</h2>
<ul>
	<li>python : 3.10+</li>
	<li>flask : 3.1.3</li>
	<li>requests : 2.34.2</li>
	<li>python-dotenv : 1.2.4</li>
	<li>waitress : 3.0.2</li>
</ul>


```bash
#Copy the repository
git clone https://github.com/Swayam-Swapnila-Das7/Weather-app.git

#move to the folder/repository
cd Weather-app

#create a vertual environment
python3 -m venv venv

#activte the virtual environment(linux)
source venv/bin/activate

#create your environment file
cat <<EOF > .env
SECRET_KEY = yourKey
EOF

#install the requirements
pip install -r requirements.txt

#run the flask app
python3 app.py
```

#access the web on local host

open your browser and visit 
http://localhost:8080 or  http://127.0.0.1:8080

for other devices on same network use `http://your-systems-ip:8080`