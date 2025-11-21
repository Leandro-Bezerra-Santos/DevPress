import express from "express";
export const routerArticles = express.Router();

routerArticles.get('/articles', (req, res) =>{
    res.send('routes the articles')
})

routerArticles.get('/admin/articles/new', (req, res) =>{
    res.send('routes the creation new article')
})