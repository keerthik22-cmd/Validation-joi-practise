const Joi = require("joi");
const readline = require("readline");

// Joi validation schema (multiple datatypes)
const schema = Joi.object({
  name: Joi.string().min(3).required(),                 // string
  email: Joi.string().email().required(),               // string
  age: Joi.number().integer().min(18).required(),       // number
  isActive: Joi.boolean().required(),                   // boolean
  dob: Joi.date().less("now").required(),               // date
  skills: Joi.array().items(Joi.string()).min(1),       // array
  address: Joi.object({                                 // object
    city: Joi.string().required(),
    pincode: Joi.number().required()
  }).required(),
                 
});

// Readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Manual input step-by-step
rl.question("Enter name: ", (name) => {
  rl.question("Enter email: ", (email) => {
    rl.question("Enter age: ", (age) => {
      rl.question("Is Active (true/false): ", (isActive) => {
        rl.question("Enter skills (comma separated): ", (skills) => {
          rl.question("Enter city: ", (city) => {
            rl.question("Enter pincode: ", (pincode) => {
              rl.question("Enter DOB (YYYY-MM-DD): ", (dob) => {

                // User input data
                const userData = {
                  name,
                  email,
                  age: Number(age),
                  isActive: isActive === "true",
                  skills: skills.split(",").map(s => s.trim()),
                  address: {
                    city,
                    pincode: Number(pincode)
                  },
                  dob
                };

                // Validate with Joi
                const { error, value } = schema.validate(userData, {
                  abortEarly: false // show all errors
                });

                if (error) {
                  console.log("\n❌ Validation Errors:");
                  error.details.forEach(err =>
                    console.log("-", err.message)
                  );
                } else {
                  console.log("\n✅ Validation Successful");
                  console.log("User Data:", value);
                }

                rl.close();
              });
            });
          });
        });
      });
    });
  });
});
