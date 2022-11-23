import mongoose from "mongoose";
var Schema = mongoose.Schema;

const imageSchema = new Schema(
    {
        path: {
            type: String,
            require: true,
        },
        productId: {
            type: Schema.Types.ObjectId,
            require: true,
        },
        status: {
            type: Boolean,
            require: true,
            default: true,
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);
const imageModel = mongoose.model("image", imageSchema);
export default imageModel;