import bodyParser from "body-parser";
import express from "express";
import pkg from 'slugify'
import { Category } from "./Category.js";
import { where } from "sequelize";
export const routerCategories = express.Router();

const slugify = pkg;


routerCategories.get('/categories', (req, res) =>{
    res.send('routes the categories')
})

routerCategories.get('/admin/categories/new', (req, res) =>{
    res.render('admin/categories/new')
})

routerCategories.post('/categories/save', (req, res) =>{
    const { title } = req.body;

    if(title){
        Category.create({
            title: title,
            slug: slugify(title) //deixa a string sem separação para a url
        }).then(() =>{
            res.redirect('/admin/categories')
        })
    }else{
        res.redirect('/admin/categories/new');
    }
})

routerCategories.get('/admin/categories', (req,res) =>{
    Category.findAll().then(categories =>{
        res.render('admin/categories/index', {
            categories: categories
        });
    })
})

routerCategories.post('/categories/delete', (req, res) =>{
    const { id } = req.body;
    if(id){
        Category.destroy({
            where: {
                id: id
            }
        }).then(() =>{
            res.redirect('/admin/categories')
        })
    } else {
        res.redirect('/admin/categories')
    }
})

routerCategories.get('/admin/categories/edit/:id', (req, res) =>{
    const { id } = req.params;

    if(isNaN(id)){
            res.redirect('/admin/categories');
    }

    Category.findByPk(id).then(categories =>{
        if(categories != undefined){
            res.render('./admin/categories/edit', {categories: categories})
        } else{
            res.redirect('/admin/categories');
        }
    }).catch(err =>{
         res.redirect('/admin/categories');
    })
});

routerCategories.post('/categories/update', (req,res) =>{
    const { id, title } = req.body;

    Category.update({title: title, slug: slugify(title)}, {
        where: {
            id:id
            }
        }).then(()=>{
            res.redirect('/admin/categories');
        })
})