import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
    description: {
        type: String,
        trim: true,
        require: true,
        
    },    
    name: {type: String,
        trim: true,
        
        require: true ,    
    },
    productImage: {
        data: String,

           
    },

    avatar: {
        type: String,  //cloudinary url 
    },
    
    price: {
        type: Number ,
        default:0,
            
    },
    stock: {
        type: Number ,
        default:0,
            
    },

    category: {
        type: mongoose.Schema.Types.ObjectId ,
        ref:"Category"
            
    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }




},
{timestamps:true});

const Product = mongoose.model('Product', productSchema);

 //const user =  new User();
/* user.name = 'seema1',
user.email = 'kumud6669@gmail.com' 
user.save(); */
export  { Product };

