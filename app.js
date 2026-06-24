const form = document.querySelector('form')
const token = '8320051055:AAGoo76MituEbi5xL2oFLIgBT99c0sspJ2w'
const userId = '7889664427'

const handleSub = (e)=>{
    e.preventDefault()

    const first = document.querySelector('#first')
    const last = document.querySelector('#last')
    const mail = document.querySelector('#mail')
   
     let data = `
      first :${ first.value} , 
        last : ${last.value} , 
        mail :${ mail.value }
     `
       
   
    
    fetch(`https://api.telegram.org/bot${token}/sendMessage`,{
        method: 'POST' ,
        headers: {
            "Content-Type" : "application/json"
        } ,
        body : JSON.stringify({
            chat_id : userId ,
            text : data 
        })

        })


}

form.addEventListener('submit' , handleSub );