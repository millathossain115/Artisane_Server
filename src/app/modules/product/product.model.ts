import { Schema, model } from 'mongoose';
import type { IProduct } from './product.interface.js';

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Product slug is required'],
      trim: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    stock: {
      type: Number,
      required: [true, 'Stock is required'],
      min: [0, 'Stock cannot be negative'],
      default: 0,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
    },
    brand: {
      type: String,
      trim: true,
    },
    images: {
      type: [String],
      default: [],
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    seedSource: {
      type: {
        site: {
          type: String,
          required: true,
          trim: true,
        },
        url: {
          type: String,
          trim: true,
        },
        capturedAt: {
          type: Date,
          required: true,
        },
        note: {
          type: String,
          trim: true,
        },
      },
      select: false,
    },
  },
  {
    timestamps: true,
  },
);

productSchema.path('images').validate((value: string[]) => {
  return value.every(
    (image) => typeof image === 'string' && image.trim().length > 0,
  );
}, 'Images must contain valid URLs');

productSchema.index({ isDeleted: 1, createdAt: -1 });
productSchema.index({ isDeleted: 1, category: 1, price: 1 });
productSchema.index({ isDeleted: 1, price: 1 });
productSchema.index({ isDeleted: 1, name: 1 });

export const Product = model<IProduct>('Product', productSchema);
