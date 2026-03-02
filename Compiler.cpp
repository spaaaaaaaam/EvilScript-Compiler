#include <iostream>
#include <fstream>
#include<vector>
#include <algorithm>

int excep(int line ,std::string type = "error") {
    std::cout<<type<<" on line: "<<line<<std::endl;
    return(line);

}

int main() {
    //setup for files read
    std::ifstream codeFile("C:/Users/SR0005/Downloads/github/EvilScript-Compiler/main.es");
    std::string lineOFCode; //were lines of code read from file are stored

    while (std::getline(codeFile,lineOFCode)) {
        // gets the number of words on this line
        std::string::difference_type n = std::count(lineOFCode.begin(), lineOFCode.end(), '$');
        int count = static_cast<int>(n) + 1;
        std::string::difference_type j = std::count(lineOFCode.begin(), lineOFCode.end(), '/');

        // creating words array
        count += static_cast<int>(j) / 2;
        std::string words[count][2];
        std::cout<<count<<std::endl;




    }



    codeFile.close();
    return 0;
}