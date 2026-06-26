import axios from "axios"

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY
// console.log('Pexels:',PEXELS_KEY);
// console.log('unsplash',UNSPLASH_KEY)
export const fetchPhoto = async(query,per_page=20)=>{
    const response = await axios.get('https://api.unsplash.com/search/photos',
{
    params:{query,per_page},
    headers:{Authorization:`Client-ID ${UNSPLASH_KEY}`}
})

let normalizeData = response.data.results.map((items)=>({

    id:items.id,
    type:'photo',
    title:items.alt_description,
    src:items.urls.full,
    thumbnail:items.urls.thumb
})
)
//  console.log(normalizeData)
return normalizeData
}
export const fetchVideo = async (query,per_page=15)=>{
    const response = await axios.get('https://api.pexels.com/v1/videos/search',
{
    params:{query,per_page},
    headers:{Authorization:PEXELS_KEY}
})
 //console.log(response.data.videos);
    
    let normalizeData = response.data.videos.map((items)=>({
        id:items.id,
        type:'video',
        title:items.user.name,
        src:items.video_files[0]?.link,
        thumbnail:items.image
    }))
    // console.log(normalizeData)
    return normalizeData
}