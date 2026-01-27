<p align="center">
  <img src="icon.png" alt="Project Logo" width="21%">
</p>

## Gramps Web for StartOS

A Gramps Web implementation for StartOS:

# Gramps Web &ndash; Frontend

Welcome to **Gramps Web**, a modern, feature-packed, free & open source web app for browsing and collaboratively editing genealogical databases. Fully interoperable with the [Gramps](https://gramps-project.org) desktop application, Gramps Web brings your family history to the web, making it accessible from anywhere and easy to share.


## What is Gramps Web?

**Gramps Web** is a web based application, ideally suited for collaborating with others to build your family tree together. It can be accessed from any mobile or portable web-enabled device. Gramps Web is free & open source software, with the privacy and control of your data a top priority.

Gramps Web is designed to be a companion to [Gramps Desktop](https://gramps-project.org), the leading open source genealogy desktop application.

Key highlights of Gramps Web include:

- 🌐 **Access Anywhere:** Browse and edit your family tree on any web-enabled device.
- 🤝 **Collaborative Features:** Share and collaborate with family members in real-time.
- 🔒 **Privacy First:** Advanced privacy controls ensure your data stays secure.
- 🗺️ **Interactive Visualizations:** Family tree charts, dynamic maps, and more.
- 🧩 **Bi-Directional Sync:** Seamlessly sync data between Gramps Web and Gramps Desktop.

[Learn More at grampsweb.org ➡️](https://www.grampsweb.org/)


## Features at a Glance

- **Interactive Family Tree Charts:** Explore ancestor, descendant, fan, and hourglass charts with ease.
- **Powerful Mapping Tools:** Visualize places on interactive maps, including custom overlays for historical maps.
- **Integrated Blog:** Document your research in story format with images, all stored in the Gramps database.
- **Advanced Search:** Search all record types with support for wildcards and logical operators.
- **DNA & Chromosome Tools:** View DNA matches and analyze chromosome data.
- **AI Chat Assistant:** Chat with your family tree, in your native language, powered by AI.
- **Full Customization & Internationalization:** Switch between 40+ languages and export your data any time.

## StartOS Specifics

This implimentation uses the built in sqlite database for handling data, it may not work well with very large family trees.

## Building from source

1. Set up your [environment](https://staging.docs.start9.com/packaging-guide/environment-setup.html).

1. Clone this repository and `cd` into it.

1. run `make`.

1. The resulting `.s9pk` can be side loaded into StartOS.

@TODO

add initial start config for 3 required env vars

add action with input to change env variables and add unions to them

case where user uploads TREE not named 'Gramps Web': give warning that they will need to change the GRAMPSWEB_TREE string to the name of the tree that they upload.

Option allowing filebrowser location for media?

Pull in optional env variables in main.ts