import express from "express";
export const routerCategories = express.Router();

routerCategories.get('/categories', (req, res) =>{
    res.send('routes the categories')
})

routerCategories.get('/admin/categories/new', (req, res) =>{
    res.send('routes the categories')
})