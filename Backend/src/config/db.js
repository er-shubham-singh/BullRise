import mongoose from 'mongoose'

const dbname=process.env.DB_NAME
const dbURI=process.env.MONGO_URI 

console.log("db : ",dbURI)

const dbConnect=async()=>{
    try{
        const conn = await mongoose.connect(`${dbURI}/${dbname}`)
        console.log(`Database connected successfully ${dbname}`)
        
        // Drop the old non-sparse unique index if it exists, letting mongoose rebuild it with sparse: true
        try {
            await mongoose.connection.db.collection("users").dropIndex("mobileNo_1");
            console.log("Dropped old unique mobileNo index successfully. Rebuilding index...");
        } catch (err) {
            // Index might not exist or already be dropped/sparse
        }
    }catch(error){
        console.log('Database connection error',error)
        process.exit(1)
    }
}

export default dbConnect


