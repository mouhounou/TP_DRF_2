from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.response import Response
from rest_framework.decorators import api_view

from .models import Product, Category, Cart, CartItem
from .serializers import ProductSerializer, CategorySerializer, CartItemSerializer, CartSerializer


@api_view(['GET'])
def get_products(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def get_product(request, id):
    product = get_object_or_404(Product, pk=id)
    serializer = ProductSerializer(product)
    return Response(serializer.data)


@api_view(['GET'])
def get_categories(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def get_cart(request):
    cart, created = Cart.objects.get_or_create(user=None)
    serializer = CartSerializer(cart)
    return Response(serializer.data)


@api_view(['POST'])
def add_cart(request):
    product = get_object_or_404(Product, pk=request.data.get('product_id'))

    cart, created = Cart.objects.get_or_create(user=None)
    item, created = CartItem.objects.get_or_create(cart=cart, product=product)

    if not created:
        item.quantity += 1
        item.save()

    serializer = CartSerializer(cart)
    return Response(serializer.data, status=status.HTTP_201_CREATED)


@api_view(['POST'])
def remove_from_cart(request):
    item_id = request.data.get('item_id')
    CartItem.objects.filter(id=item_id).delete()
    return Response({'message': 'Item removed from cart'})


@api_view(['POST'])
def update_cart_item(request):
    item = get_object_or_404(CartItem, pk=request.data.get('item_id'))

    try:
        quantity = int(request.data.get('quantity'))
    except (TypeError, ValueError):
        return Response({'quantity': ['Nombre entier requis.']}, status=status.HTTP_400_BAD_REQUEST)

    if quantity < 1:
        return Response({'quantity': ['La quantité doit être au moins 1.']}, status=status.HTTP_400_BAD_REQUEST)

    item.quantity = quantity
    item.save()
    return Response(CartSerializer(item.cart).data)