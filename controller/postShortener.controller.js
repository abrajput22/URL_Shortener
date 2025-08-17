/*
import fs from "fs/promises";
import {loadlinks,savelinks} from "../models/shortener.model.js"

export const postShortener =async (req, res) => {
    let { url, shortcode } = req.body;
    let links = await loadlinks();
  
    if (links[shortcode]) {
      return res.send(`<h1>Shortcode already exists. Go to homepage.</h1>
      <br> <a href="/">Click here</a>`);
    }
  
    links[shortcode] = url;
    await savelinks(links);
  
    console.log("Inside POST request");
    res.redirect("/");
  };


 export const getShortenPage=async (req, res) => {
    console.log("Inside GET / route");
  
    let links = await loadlinks();
    return res.render("index",{links,req});
  };

  export const redirectToShort=async (req, res) => {
    let { shortcode } = req.params;
    let links = await loadlinks();
  
    if (!links[shortcode]) {
      return res.status(404).send("Shortcode not found.");
    }
  
    res.redirect(links[shortcode]);
  };
  */


  
import fs from "fs/promises";
import {loadlinks,savelinks,getLinkByShortcode} from "../models/shortener.model.js"

export const postShortener =async (req, res) => {
    let { Url,Shortcode } = req.body;
    let link= await getLinkByShortcode(Shortcode);
  
    if (link) {
      return res.send(`<h1>Shortcode already exists. Go to homepage.</h1>
      <br> <a href="/">Click here</a>`);
    }

    await savelinks({Shortcode,Url });
  
    console.log("Inside POST request");
    res.redirect("/");
  };


 export const getShortenPage=async (req, res) => {
    console.log("Inside GET / route");
  
    let links = await loadlinks();
    return res.render("index",{links,req});
  };

  export const redirectToShort=async (req, res) => {
    let { shortcode } = req.params;
    let link= await getLinkByShortcode(shortcode);
    if (!link) {
      return res.status(404).send("Shortcode not found.");
    }
  
    res.redirect(link.url);
  };
  