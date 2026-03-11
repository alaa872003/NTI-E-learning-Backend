import { v2 as cloudinary } from "cloudinary"
import { config } from './env.js';




cloudinary.config( {
    cloud_name : config.CLOUDINARY.CLOUD_NAME || "ddblajtcv" ,
    api_key : config.CLOUDINARY.API_KEY|| 191375559738226 ,
    api_secret : config.CLOUDINARY.API_SECRET || "IAz_8hjpXRaAq4d5mRWcX3ECV7w" 
} )


export default cloudinary


