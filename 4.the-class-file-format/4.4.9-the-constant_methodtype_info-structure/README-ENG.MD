4.4.9. The CONSTANT_MethodType_info Structure
The CONSTANT_MethodType_info structure is used to represent a method type:

CONSTANT_MethodType_info {
    u1 tag;
    u2 descriptor_index;
}
The items of the CONSTANT_MethodType_info structure are as follows:

tag
The tag item has the value CONSTANT_MethodType (16).

descriptor_index
The value of the descriptor_index item must be a valid index into the constant_pool table. The constant_pool entry at that index must be a CONSTANT_Utf8_info structure (§4.4.7) representing a method descriptor (§4.3.3).