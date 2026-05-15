const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'products.json');
const UPLOAD_DIR = path.join(__dirname, 'uploads');

if(!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// serve static site and uploads
app.use('/', express.static(path.join(__dirname)));
app.use('/uploads', express.static(UPLOAD_DIR));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = file.fieldname + '_' + Date.now() + ext;
    cb(null, name);
  }
});
const upload = multer({storage});

function readProducts(){
  try{
    if(!fs.existsSync(DATA_FILE)){
      fs.writeFileSync(DATA_FILE, JSON.stringify([]));
      return [];
    }
    const raw = fs.readFileSync(DATA_FILE,'utf8');
    return JSON.parse(raw || '[]');
  }catch(e){
    console.error('readProducts error', e);
    return [];
  }
}

function writeProducts(arr){
  fs.writeFileSync(DATA_FILE, JSON.stringify(arr, null, 2));
}

app.get('/api/products', (req, res)=>{
  const products = readProducts();
  res.json(products.sort((a,b)=>b.createdAt - a.createdAt));
});

app.post('/api/products', upload.fields([{name:'image'},{name:'video'}]), (req, res)=>{
  try{
    const {name, description, story} = req.body;
    if(!name) return res.status(400).json({error:'name required'});
    const files = req.files || {};
    const image = files.image && files.image[0] ? '/uploads/' + files.image[0].filename : '';
    const video = files.video && files.video[0] ? '/uploads/' + files.video[0].filename : '';
    const products = readProducts();
    const product = {
      id: 'p_' + Date.now(),
      name,
      description: description||'',
      story: story||'',
      image,
      video,
      createdAt: Date.now()
    };
    products.push(product);
    writeProducts(products);
    res.status(201).json(product);
  }catch(e){
    console.error(e);
    res.status(500).json({error:'failed to save product'});
  }
});

app.listen(PORT, ()=>console.log('Server running on http://localhost:' + PORT));
