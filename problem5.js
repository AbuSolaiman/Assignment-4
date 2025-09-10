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

const allMark = resultReport (100


);
console.log(allMark);


