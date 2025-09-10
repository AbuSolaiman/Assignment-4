function totalFine( fare ) 
    {
     if (typeof fare!== "number" || fare <= 0)
        {
            return "Invalid";
        }
        else
        {
            const surcharge = fare * 0.20; 
            const serviceCharge = 30; 
            const total = fare + surcharge + serviceCharge;

            return total;
        }
    }


function  onlyCharacter( str )
    {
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


function  bestTeam( player1, player2 ) 
    {
        if ( typeof player1 !== "object" || typeof player2 !== "object")
        {
            return "Invalid";
        }
            let totalPlayer1 = player1.foul + player1.cardY + player1.cardR;
            let totalPlayer2 = player2.foul + player2.cardY + player2.cardR;

        if ( totalPlayer1 < totalPlayer2)
        {
            return player1.name;
        }
        else if ( totalPlayer2 < totalPlayer1)
        {
            return player2.name;
        }
        else 
        {
            return "Tie";
        }
    }


function  isSame(arr1 , arr2 ) 
    {
        if (!Array.isArray(arr1) || !Array.isArray(arr2)) 
        {
            return 'Invalid';
        }
        if (arr1.length !== arr2.length) 
        {
            return false;
        }
        for (let i = 0; i < arr1.length; i++) 
        {
            if (arr1[i] !== arr2[i]) 
            {
                return false;
            }
        }
            return true;

    }


function  resultReport( marks ) 
    {
        if (!Array.isArray(marks)) 
        {
            return 'Invalid';
        }
        const passMark = 40;
        let sum = 0;
        let pass = 0;
        let fail = 0;
        for (const mark of marks) 
        {
            sum += mark;
            if (mark >= passMark) 
            {
                pass++;
            } 
            else 
            {
                fail++;
            }
        }
        const avgMark = sum / marks.length;
        let finalScore = Math.round(avgMark);
        const average = {
                            finalScore: finalScore,
                            pass: pass,
                            fail: fail,
                        }
        if ( marks.length === 0)
        {
            return {
                finalScore:0,
                pass:0,
                fail:0
            }
        }
        return average;
}