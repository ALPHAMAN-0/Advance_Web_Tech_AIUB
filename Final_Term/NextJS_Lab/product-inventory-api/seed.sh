#!/bin/sh
# Adds six sample products (three categories) through the API.
# Start the API first, then run:  sh seed.sh
# For another address:            API_URL=http://localhost:4001 sh seed.sh

API_URL="${API_URL:-http://localhost:4000}"

add_product() {
  curl -s -X POST "$API_URL/products" \
    -H "Content-Type: application/json" \
    -d "$1"
  echo
}

add_product '{"name":"iPhone 15","description":"Smartphone with a 6.1 inch display","price":999.99,"stock":50,"category":"Electronics","isActive":true}'
add_product '{"name":"Wireless Headphones","description":"Over-ear headphones with noise cancelling","price":149.5,"stock":8,"category":"Electronics","isActive":true}'

# No "stock": the backend uses its default, 0.
add_product '{"name":"Office Chair","description":"Adjustable chair with lumbar support","price":189,"category":"Furniture","isActive":true}'
add_product '{"name":"Standing Desk","description":"Height adjustable desk, 140 cm wide","price":420,"stock":5,"category":"Furniture","isActive":false}'

# No "description" and no "isActive": the backend uses null and true.
add_product '{"name":"Notebook Pack","price":12.75,"stock":300,"category":"Office Supplies"}'
add_product '{"name":"Gel Pen Set","description":"Twelve gel pens in different colors","price":6.99,"stock":120,"category":"Office Supplies","isActive":true}'
