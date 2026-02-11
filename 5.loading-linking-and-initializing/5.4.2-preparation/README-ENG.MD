5.4.2. Preparation
Preparation involves creating the static fields for a class or interface and initializing such fields to their default values (§2.3, §2.4). This does not require the execution of any Java Virtual Machine code; explicit initializers for static fields are executed as part of initialization (§5.5), not preparation.

During preparation of a class or interface C, the Java Virtual Machine also imposes loading constraints (§5.3.4):

Let L1 be the defining loader of C. For each instance method m declared in C that can override (§5.4.5) an instance method declared in a superclass or superinterface D = <N2, L2>, for each class or interface name N mentioned by the descriptor of m (§4.3.3), the Java Virtual Machine imposes the loading constraint NL1 = NL2.

For each instance method m declared in a superinterface I = <N3, L3> of C, if C does not itself declare an instance method that can override m, then a method is selected (§5.4.6) with respect to C and the method m in I. Let D = <N2, L2> be the class or interface that declares the selected method. For each class or interface name N mentioned by the descriptor of m, the Java Virtual Machine imposes the loading constraint NL2 = NL3.

Preparation may occur at any time following creation but must be completed prior to initialization.