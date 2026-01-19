def checkout(request):
    order = Order.objects.get(user=request.user, complete=False)
    order.complete = True
    order.save()