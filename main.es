Command_group$Create_command_group(print)/End_line/ @ this is a comment
Command_group(print)$Establish$Start_defining_function/Open_indent//End_line/  @ all this code does is print Hello world
 Command_group(print)$Establish$return(Byte_Array)/End_line/
 Command_group(print)$Input_char_array/End_line/
 Command_group(print)$Input_byte_array/End_line/
 Command_group(print)$Finish_defining_function/Close_indent//End_line/
Command_group(print)$Establish$Start_defining_function/Open_Indent//End_line/
 Print_text_to_the_terminal({True})$Print_name(print1)/Open_Indent//End_line/
  Give_input({'H','e','l','l','o',' ','W','o','r','l','d'})/End_line/
  print/Close_indent//End_line/
 Command_group(print)$Establish$Finish_defining_function_code/Close_indent/End_line/
Command_group(Main)$Establish$Start_defining_function_code/Open_indent/
 Command_group(print)$execute/End_line/
 Command_group(Main)$Establish$Finish_defining_function_code/Close_indent/End_line/
