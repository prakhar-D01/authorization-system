import mongoose from "mongoose";

export async function connect() {
    try{
        await mongoose.connect(process.env.MONGO_URL!);

        const connection= mongoose.connection;

        connection.on('connected', ()=>{
            console.log('MongoDB connected Successfully')
        });

        connection.on("error", (err) => {
          console.log(`MongoDB connection error ${err}`);
          process.exit(1);
        });
    }
    catch(err){
        console.log('Something went wrong');
        console.error(err);
    }
}