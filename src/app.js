const express = require('express')
const path = require("path");
const bodyParser = require('body-parser')
const supabaseClient = require('@supabase/supabase-js')


const app= express()
const port = 3000;

app.use(bodyParser.json());

// Initialize Supabase Client
const supabaseURL = 'https://osqadgxnjkvkrspunfjw.supabase.co';
const supabaseKey = 'sb_publishable_a_Km4vQANENIbMl1dy__kw_qUlYlfwD';
const supabase = supabaseClient.createClient(supabaseURL, supabaseKey)


// Directory Paths
const publicPath = path.join(__dirname, "..", "public");
const htmlPath = path.join(publicPath, "HTML Files")

//Static Middlewear
app.use(express.static(publicPath));
app.use(express.static(htmlPath))

// Home page
app.get('/', (req, res) => {
    res.sendFile(path.join(htmlPath, "homePage.html"));
});



// Start Express 
app.listen(port, () => {
    console.log(`Express app listening on port ${port}`);
});

// Get accounts functions
app.get('/accounts', async (req, res) => {
    console.log('Attempting to get all Customers');

    const {data, error} = await supabase.from('accounts').select();

    if(error) {
        console.log(`Error: ${JSON.stringify(error)}`);
        res.statusCode = 500;
        res.json({message: 'An error occured when attemping to retrieve your data'});
    } else {
        console.log(`Received Data: ${JSON.stringify(data)}`);
        res.json(data);
    }
})

// Get account from a specific user function
app.get('/accounts-signin', async (req, res) => {
    console.log('Attempting to get all Customers');

    const {data, error} = await supabase.from('accounts').select().eq('email', 'test.user@test.com');

    if(error) {
        console.log(`Error: ${JSON.stringify(error)}`);
        res.statusCode = 500;
        res.json({message: 'An error occured when attemping to retrieve your data'});
    } else {
        console.log(`Received Data: ${JSON.stringify(data)}`);
        res.json(data);
    }
})


// Put function: Adds a new customer into the accounts table 
app.post('/create_account', async(req, res) => {
    console.log('Attempting to add a customer to the accounts table');
    console.log(`Request: ${JSON.stringify(req.body)}`);

    const firstName = req.body.first_name;
    const lastName = req.body.last_name;
    const userEmail = req.body.email;
    const userPassword = req.body.password;

    const{data, error} = await supabase
    .from('accounts')
    .insert([{
        first_name: firstName,
        last_name: lastName,
        email: userEmail,
        password: userPassword
    }])
    .select();

    if(error) {
        console.log(`Error: ${JSON.stringify(error)}`);
        res.statusCode = 500;
        res.json({message: 'An error occured when attemping to save your data'});
    } else {
        console.log(`Saved Data: ${JSON.stringify(data)}`);
        res.json(data);
    }

    res.send();
})

// Page Not Found handler
app.use((req, res) => {
    res.status(404).sendFile(path.join(htmlPath, "404.html"));
});
