# flashbang
## Description
This was a project I started developing in June 2024, because I wanted to learn a new framework, Django, and create something cool. After starting development, I realized that anki basically provides everything I might want in a flashcard application... so I stopped working on the project. The niche was taken :( but I still had fun making this flashcard application project.

## Why Django?
 I think the [Django](https://www.djangoproject.com/) framework is really cool, and I love the design philosophy. Because of the batteries-included design, I decided this would be an easy framework to learn. I created this project, and I also used Django as the framework for which I taught an aspiring programmer some basics of coding through designing and creating a web application.

## Project Structure
In the src folder, the authentication, cards, and flashbang directories are all django modules which work together - flashbang is the main module.

Also in the src folder is a flashbang_frontend directory, which is a react web application that is intended to provide a frontend for the application.

## Setup
### Installation
 - Install everything in the requirements.txt ([venv](https://docs.python.org/3/library/venv.html) for python recommended)
 - run `npm install` in the flashbang_frontend directory
### Running
 - Run `python src/manage.py runserver` to start the django framework
 - Run `npm start` in the `src/flashbang_frontend` directory to start the React frontend

## Project Status
As detailed in the description section, this project is no longer being worked on. If you follow the setup instructions, both the django backend and the react frontend work - but I didn't figure out how to connect them.

## Authors
All code written by Aidan Behn-Wehner.