import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// Add new product
export async function POST(request: Request) {
  try {
    const productData = await request.json();

    if (!productData.name || !productData.price || !productData.category) {
      return NextResponse.json({ message: 'Missing required product fields' }, { status: 400 });
    }

    const newId = productData.id || `prod-${Date.now()}`;

    const newProduct = await prisma.product.create({
      data: {
        id: newId,
        name: productData.name,
        description: productData.description || '',
        price: parseFloat(productData.price),
        originalPrice: parseFloat(productData.originalPrice || productData.price),
        category: productData.category,
        image: productData.image || '',
        benefits: productData.benefits || [],
        rating: parseFloat(productData.rating || '5.0'),
        reviews: parseInt(productData.reviews || '0'),
        stock: parseInt(productData.stock || '20'),
        specs: productData.specs || {},
        pros: productData.pros || [],
        cons: productData.cons || [],
        tags: productData.tags || []
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Product added successfully',
      product: {
        ...newProduct,
        _id: newProduct.id // compatibility
      },
    }, { status: 201 });

  } catch (error) {
    console.error('Add product error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}

// Edit existing product
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { _id, id, ...updateData } = body;

    const targetId = id || _id;

    if (!targetId) {
      return NextResponse.json({ message: 'Missing product ID' }, { status: 400 });
    }

    const updatedProduct = await prisma.product.update({
      where: { id: targetId },
      data: {
        name: updateData.name,
        description: updateData.description,
        price: updateData.price ? parseFloat(updateData.price) : undefined,
        originalPrice: updateData.originalPrice ? parseFloat(updateData.originalPrice) : undefined,
        category: updateData.category,
        image: updateData.image,
        benefits: updateData.benefits,
        rating: updateData.rating ? parseFloat(updateData.rating) : undefined,
        reviews: updateData.reviews ? parseInt(updateData.reviews) : undefined,
        stock: updateData.stock ? parseInt(updateData.stock) : undefined,
        specs: updateData.specs,
        pros: updateData.pros,
        cons: updateData.cons,
        tags: updateData.tags
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Product updated successfully',
      product: {
        ...updatedProduct,
        _id: updatedProduct.id // compatibility
      },
    });

  } catch (error) {
    console.error('Update product error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}

// Delete product
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ message: 'Missing product ID' }, { status: 400 });
    }

    const deletedProduct = await prisma.product.delete({
      where: { id: id }
    });

    return NextResponse.json({
      success: true,
      message: 'Product deleted successfully',
      product: deletedProduct
    });

  } catch (error) {
    console.error('Delete product error:', error);
    return NextResponse.json({ message: error instanceof Error ? error.message : 'Internal Server Error' }, { status: 500 });
  }
}
