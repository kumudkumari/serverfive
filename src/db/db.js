import mongoose from "mongoose"


 const  connectDB = async()=> {
    try{
    const connectionInstance = await mongoose
    .connect(process.env.MONGODB_URI);
    console.log(`data base connected : ${typeof connectionInstance}` )
} catch (error){

    console.log('error hai:', error )
    
}
}

export default connectDB ;
