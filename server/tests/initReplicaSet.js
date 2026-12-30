import mongoose from "mongoose";

const initReplicaSet = async () => {

    try {

        await mongoose.connect(
            "mongodb://127.0.0.1:27017/admin?directConnection=true"
        );

        const result = await mongoose.connection.db
            .admin()
            .command({
                replSetInitiate: {
                    _id: "rs0",
                    members: [
                        {
                            _id: 0,
                            host: "localhost:27017"
                        }
                    ]
                }
            });

        console.log(result);

    } catch (error) {

        console.error(error.message);

    } finally {

        await mongoose.disconnect();

    }
};

initReplicaSet();