from utils.addition import add
from utils.subtraction import subtract
from utils.multiplication import multiply
from utils.division import divide
a = int(input("enter 1st number:"))
b = int(input("enter 2nd number:"))

result1 = add(a,b)
print("Sum of",a,"and", b,"is" ,result1)

result2 = subtract(a,b)
print("subtract of",a,"and",b,"is",result2)

result3 = multiply(a,b)
print("multiply of",a,"and",b,"is",result3)

result4 = divide(a,b)
print("divide of",a,"and",b,"is",result4)