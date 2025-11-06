import React, {useState} from 'react'
import axios from 'axios'

export default function Home(){
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('')
  const [preview, setPreview] = useState(null)

  const onGenerate = async ()=>{
    if(!file){ alert('Upload design first'); return }
    setStatus('Preparing...')
    const b64 = await fileToBase64(file)
    setStatus('Sending to backend...')
    try{
      const res = await axios.post(import.meta.env.VITE_API_BASE + '/api/generate', {
        image_b64: b64,
        filename: file.name,
        category: 'fashion',
        style: 'studio',
        model_type: 'arab_woman'
      })
      if(res.data.result_b64){
        setPreview('data:image/png;base64,'+res.data.result_b64)
        setStatus('Done')
      } else if(res.data.result_url){
        setPreview(res.data.result_url)
        setStatus('Done')
      } else setStatus('No image returned')
    }catch(e){
      console.error(e); setStatus('Error: '+(e.message||e))
    }
  }

  const fileToBase64 = (f)=> new Promise((res,rej)=>{
    const r=new FileReader(); r.onload=()=>res(r.result.split(',')[1]); r.onerror=rej; r.readAsDataURL(f)
  })

  return (
    <div>
      <header className="header container card"><img src="/modelize-logo.png" alt="logo" className="logo"/><div><h1>Modelize.ai</h1><p style={{margin:0,color:'var(--muted)'}}>AI Fashion & Decor Mockups</p></div></header>
      <main className="container">
        <section className="card">
          <h2>Upload your design</h2>
          <input type="file" accept="image/*" onChange={e=>setFile(e.target.files[0])} />
          <div style={{height:12}}/>
          <button className="btn" onClick={onGenerate}>Generate Mockup</button>
          <p>{status}</p>
        </section>
        <section className="card" style={{marginTop:16}}>
          <h3>Preview</h3>
          {preview ? <img src={preview} style={{maxWidth:'100%'}} alt="preview"/> : <div style={{color:'var(--muted)'}}>No preview yet</div>}
        </section>
      </main>
    </div>
  )
}
