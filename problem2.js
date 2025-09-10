function  onlyCharacter( str ) {
    if (typeof str !== "string")
    {
        return "Invalid";
    }
    else
    {
        const stringWithoutSpaces = str.replace(/ /g,'');
        const result = stringWithoutSpaces.toUpperCase();
        return result;
    }
}

const character = onlyCharacter(" ha ck m e 1 @ru.c  n  " );
console.log(character);

