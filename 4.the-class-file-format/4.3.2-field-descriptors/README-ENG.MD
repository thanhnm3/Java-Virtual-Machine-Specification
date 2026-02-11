4.3.2. Field Descriptors
A field descriptor represents the type of a field, parameter, local variable, or value.

FieldDescriptor:
FieldType
FieldType:
BaseType
ClassType
ArrayType
BaseType:
(one of)
B C D F I J S Z
ClassType:
L ClassName ;
ArrayType:
[ ComponentType
ComponentType:
FieldType
ClassName represents a binary class or interface name encoded in internal form (§4.2.1).

A field descriptor mentions a class or interface name if the name appears as a ClassName in the descriptor. This includes a ClassName nested in the ComponentType of an ArrayType.

The interpretation of field descriptors as types is shown in Table 4.3-A. See §2.2, §2.3, and §2.4 for the meaning of these types.

A field descriptor representing an array type is valid only if it represents a type with 255 or fewer dimensions.

Table 4.3-A. Interpretation of field descriptors

FieldType term	Type
B	byte
C	char
D	double
F	float
I	int
J	long
L ClassName ;	
Named class or interface type

S	short
Z	boolean
[ ComponentType

Array of given component type


The field descriptor of an instance variable of type int is simply I.

The field descriptor of an instance variable of type Object is Ljava/lang/Object;. Note that the internal form of the binary name for class Object is used.

The field descriptor of an instance variable of the multidimensional array type double[][][] is [[[D.