const PRODUCTS_KEY = 'ks_products_v1';

function readFileAsDataURL(file){
  return new Promise((res, rej)=>{
    if(!file) return res('');
    const fr = new FileReader();
    fr.onload = ()=>res(fr.result);
    fr.onerror = rej;
    fr.readAsDataURL(file);
  });
}

async function handleSubmit(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const desc = document.getElementById('desc').value.trim();
  const story = document.getElementById('story').value.trim();
  const imgFile = document.getElementById('image').files[0];
  const vidFile = document.getElementById('video').files[0];
  if(!name){ alert('Masukkan nama produk'); return; }
  const fd = new FormData();
  fd.append('name', name);
  fd.append('description', desc);
  fd.append('story', story);
  if(imgFile) fd.append('image', imgFile);
  if(vidFile) fd.append('video', vidFile);
  try{
    const res = await fetch('/api/products', {method:'POST', body: fd});
    if(!res.ok) throw new Error('Server error');
    document.getElementById('status').textContent = 'Produk tersimpan ke server. Buka halaman utama untuk melihat.';
    document.getElementById('productForm').reset();
  }catch(e){
    console.error(e);
    alert('Gagal menyimpan produk: ' + e.message);
  }
}

document.getElementById('productForm').addEventListener('submit', handleSubmit);
