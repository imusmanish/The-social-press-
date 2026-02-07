import mongoose, { Schema, Document } from 'mongoose';

export interface IComment extends Document {
  article: mongoose.Types.ObjectId;
  name: string;
  email: string;
  content: string;
  approved: boolean;
  createdAt: Date;
}

const CommentSchema = new Schema<IComment>({
  article: {
    type: Schema.Types.ObjectId,
    ref: 'Article',
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  approved: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

export default mongoose.models.Comment || mongoose.model<IComment>('Comment', CommentSchema);
