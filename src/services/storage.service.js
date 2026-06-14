const Imagekit = require('imagekit')

const imagekit = new Imagekit({
    publicKey:process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGEKIT_URL
})

async function uploadFile(file,fileName){
     const response = await imagekit.upload({
        file:file,
        fileName:fileName,
        folder:"Caption-Project"
    })
    return response
}

module.exports = uploadFile