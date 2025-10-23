const answers = {
    1: `public class Expression {
    public static void main(String args[]) {
        int a,b,exp;
        a=20; b=15;
        exp=(a*a + b*b)/(a-b);
        System.out.println("Value of the expression = " + exp);
    }
}`,
    2: `public class Salary {
    public static void main(String args[]) {
        double basic = 8600.0;
        double da, hra, cta, gross;
        da = 20.0/100.0 * basic;
        hra = 10.0/100.0 * basic;
        cta = 12.0/100.0 * basic;
        gross = basic + da + hra + cta;
        System.out.println("BASIC = " + basic);
        System.out.println("DA = " + da);
        System.out.println("HRA = " + hra);
        System.out.println("CTA = " + cta);
        System.out.println("GROSS = " + gross);
    }
}`,
    3: `import java.io.*;
class Compound {
    public static void main(String args[]) throws IOException {
        InputStreamReader read = new InputStreamReader(System.in);
        BufferedReader in = new BufferedReader(read);
        double p, r, t, si1, si2, si3;
        System.out.println("Enter principal, rate:");
        p = Double.parseDouble(in.readLine());
        r = Double.parseDouble(in.readLine());
        t = 1;
        si1 = (p * r * t)/100.0;
        p = p + si1;
        si2 = (p * r * t)/100.0;
        p = p + si2;
        si3 = (p * r * t)/100.0;
        System.out.println("Interest after first year: " + si1);
        System.out.println("Interest after second year: " + si2);
        System.out.println("Interest after third year: " + si3);
    }
}`,
    4: `import java.io.*;
class Discount {
    public static void main(String args[]) throws IOException {
        InputStreamReader read = new InputStreamReader(System.in);
        BufferedReader in = new BufferedReader(read);
        double mp, sp, t;
        System.out.println("Enter marked price:");
        mp = Double.parseDouble(in.readLine());
        t = mp - (mp * 20.0 / 100.0);
        sp = t - (t * 10.0 / 100.0);
        System.out.println("Selling price = " + sp);
    }
}`,
    5: `import java.io.*;
class Number {
    public static void main(String args[]) throws IOException {
        InputStreamReader read = new InputStreamReader(System.in);
        BufferedReader in = new BufferedReader(read);
        int a, b;
        System.out.println("Enter first number:");
        a = Integer.parseInt(in.readLine());
        System.out.println("Enter second number:");
        b = Integer.parseInt(in.readLine());
        a = a + b;
        b = a - b;
        a = a - b;
        System.out.println("After swapping: a = " + a + ", b = " + b);
    }
}`,
    6: `import java.io.*;
class Temp {
    public static void main(String args[]) throws IOException {
        InputStreamReader read = new InputStreamReader(System.in);
        BufferedReader in = new BufferedReader(read);
        double c, f;
        System.out.println("Enter temperature in Celsius:");
        c = Double.parseDouble(in.readLine());
        f = (9 * c) / 5.0 + 32.0;
        if (f > 98.6)
            System.out.println("Fever!");
        else
            System.out.println("Normal! No Fever.");
    }
}`,
    7: `import java.io.*;
class Exam {
    public static void main(String args[]) throws IOException {
        InputStreamReader read = new InputStreamReader(System.in);
        BufferedReader in = new BufferedReader(read);
        double eng, phy, chem, bio, maths, avg;
        System.out.println("Enter marks in English:");
        eng = Double.parseDouble(in.readLine());
        System.out.println("Enter marks in Physics:");
        phy = Double.parseDouble(in.readLine());
        System.out.println("Enter marks in Chemistry:");
        chem = Double.parseDouble(in.readLine());
        System.out.println("Enter marks in Biology:");
        bio = Double.parseDouble(in.readLine());
        System.out.println("Enter marks in Maths:");
        maths = Double.parseDouble(in.readLine());
        avg = (eng + phy + chem + bio + maths) / 5.0;
        if (avg >= 80)
            System.out.println("Eligible for Computer Science");
        else
            System.out.println("Eligible for Biology");
    }
}`
};

function showAnswer(num) {
    const el = document.getElementById("ans" + num);
    el.textContent = answers[num];
    el.style.display = (el.style.display === "block") ? "none" : "block";
}
