const express = require('express');
const { title } = require('node:process');
const router  = express.Router();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];


router.get('/', (req, res) => {
    res.render('index', { title: 'Mini Message Board', messages: messages});
});

router.get('/new', (req, res) => {
    res.render('form', { title: 'New Message'});
});

router.post('/new', (req, res) =>{
    const { messageText, messageUser } = req.body;
    messages.push({ text: messageText, user: messageUser, added: new Date()});
    res.redirect('/');
})

router.get('/message/:id', (req, res) =>{
    const messageId = req.params.id;
    const message = messages[messageId];

    if(!message){
        return res.status(404).send('Message not found');
    }

    res.render('details', {
        title: 'Detalhes da mensagem',
        message: message
    });
});

module.exports = router;