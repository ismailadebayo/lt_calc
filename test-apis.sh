#!/bin/bash

BASE_URL="http://localhost:3000/api/calculate"

echo "================================"
echo "1. ZAKAT CALCULATOR API TEST"
echo "================================"

curl -X POST "${BASE_URL}/zakat" \
  -H "Content-Type: application/json" \
  -d '{
    "nisab": 5000000,
    "cashInHand": [
      {"amount": "1000000"},
      {"amount": "500000"}
    ],
    "cashInBank": [
      {"amount": "5000000"}
    ],
    "deposits": [
      {"amount": "3000000"}
    ],
    "loans": [
      {"amount": "1000000"}
    ],
    "shares": [
      {"value": "2000000"}
    ],
    "pensions": [],
    "mutualFunds": [],
    "otherInvestments": [],
    "realEstateProperties": [
      {"value": "15000000"}
    ],
    "assets": [
      {"value": "500000"}
    ],
    "tradeInventory": [],
    "otherAssets": [],
    "borrowedMoney": [
      {"liabilityValue": "800000"}
    ],
    "goodsBoughtOnCredit": [
      {"liabilityValue": "200000"}
    ],
    "taxesDue": [],
    "rentDue": [],
    "otherBills": []
  }' | jq '.'

echo -e "\n\n================================"
echo "2. NET WORTH CALCULATOR API TEST"
echo "================================"

curl -X POST "${BASE_URL}/net-worth" \
  -H "Content-Type: application/json" \
  -d '{
    "cashInHand": [
      {"amount": "500000"}
    ],
    "cashInBank": [
      {"amount": "3000000"}
    ],
    "deposits": [
      {"amount": "2000000"}
    ],
    "futureDeposits": [
      {"amount": "1000000"}
    ],
    "loans": [
      {"amount": "500000"}
    ],
    "loansGiven": [],
    "vehicles": [
      {"value": "5000000"},
      {"value": "2000000"}
    ],
    "furnishings": [
      {"value": "1500000"}
    ],
    "assets": [
      {"value": "800000"}
    ],
    "tradeInventory": [],
    "otherAssets": [
      {"value": "500000"}
    ],
    "shares": [
      {"value": "3000000"}
    ],
    "pensions": [
      {"value": "10000000"}
    ],
    "mutualFunds": [
      {"value": "2000000"}
    ],
    "otherInvestments": [],
    "realEstateProperties": [
      {"value": "25000000"}
    ],
    "mortgage": [
      {"liabilityValue": "8000000"}
    ],
    "borrowedMoney": [
      {"liabilityValue": "1000000"}
    ],
    "goodsBoughtOnCredit": [
      {"liabilityValue": "500000"}
    ],
    "taxesDue": [
      {"liabilityValue": "200000"}
    ],
    "rentDue": [],
    "otherBills": [
      {"liabilityValue": "100000"}
    ]
  }' | jq '.'

echo -e "\n\n================================"
echo "3. FINANCIAL HEALTH API TEST"
echo "================================"

curl -X POST "${BASE_URL}/financial-health" \
  -H "Content-Type: application/json" \
  -d '{
    "monthlyIncome": 800000,
    "monthlyExpenses": 550000,
    "housing_mortgage_rent": 150000,
    "housing_repairs": 30000,
    "utilities_energy_water": 40000,
    "utilities_phone": 15000,
    "food_groceries": 80000,
    "food_outing": 40000,
    "family_education": 60000,
    "family_support": 30000,
    "family_help": 20000,
    "health_medical": 25000,
    "health_fitness": 15000,
    "transport_loan": 40000,
    "transport_running": 30000,
    "debts_credit_cards": 10000,
    "debts_other": 5000,
    "fun_media": 8000,
    "fun_hobbies": 12000,
    "others_personal": 10000,
    "others_misc": 5000,
    "totalSavings": 5000000,
    "totalInvestments": 3000000,
    "totalDebt": 2000000,
    "emergencyFundMonths": 5
  }' | jq '.'

echo -e "\n\n================================"
echo "4. HAJJ SAVINGS CALCULATOR API TEST"
echo "================================"

curl -X POST "${BASE_URL}/hajj" \
  -H "Content-Type: application/json" \
  -d '{
    "package": "Standard Package",
    "cost": 8500000,
    "targetYear": "2027",
    "monthlyContribution": 200000,
    "duration": 0,
    "expectedReturn": 0,
    "totalAtJourney": 0,
    "annualInflationRate": 0.1
  }' | jq '.'

echo -e "\n\n================================"
echo "5. ERROR HANDLING TEST - Invalid Nisab"
echo "================================"

curl -X POST "${BASE_URL}/zakat" \
  -H "Content-Type: application/json" \
  -d '{
    "nisab": -5000,
    "cashInHand": []
  }' | jq '.'

echo -e "\n\n================================"
echo "6. ERROR HANDLING TEST - Missing Required Fields"
echo "================================"

curl -X POST "${BASE_URL}/hajj" \
  -H "Content-Type: application/json" \
  -d '{
    "package": "Standard Package"
  }' | jq '.'

echo -e "\n\n================================"
echo "7. MINIMAL VALID REQUEST - Zakat"
echo "================================"

curl -X POST "${BASE_URL}/zakat" \
  -H "Content-Type: application/json" \
  -d '{
    "nisab": 5000000
  }' | jq '.'

echo -e "\n\n================================"
echo "8. COMPLEX SCENARIO - High Net Worth Individual"
echo "================================"

curl -X POST "${BASE_URL}/zakat" \
  -H "Content-Type: application/json" \
  -d '{
    "nisab": 5000000,
    "cashInHand": [
      {"amount": "2000000"}
    ],
    "cashInBank": [
      {"amount": "15000000"},
      {"amount": "8000000"}
    ],
    "deposits": [
      {"amount": "10000000"}
    ],
    "loans": [
      {"amount": "5000000"}
    ],
    "shares": [
      {"value": "25000000"}
    ],
    "pensions": [
      {"value": "50000000"}
    ],
    "mutualFunds": [
      {"value": "12000000"}
    ],
    "otherInvestments": [
      {"value": "8000000"}
    ],
    "realEstateProperties": [
      {"value": "100000000"},
      {"value": "75000000"}
    ],
    "assets": [
      {"value": "5000000"}
    ],
    "tradeInventory": [
      {"value": "20000000"}
    ],
    "otherAssets": [
      {"value": "3000000"}
    ],
    "borrowedMoney": [
      {"liabilityValue": "15000000"}
    ],
    "goodsBoughtOnCredit": [
      {"liabilityValue": "2000000"}
    ],
    "taxesDue": [
      {"liabilityValue": "5000000"}
    ],
    "rentDue": [
      {"liabilityValue": "500000"}
    ],
    "otherBills": [
      {"liabilityValue": "1000000"}
    ]
  }' | jq '.'

echo -e "\n\n================================"
echo "9. FINANCIAL HEALTH - Poor Score Scenario"
echo "================================"

curl -X POST "${BASE_URL}/financial-health" \
  -H "Content-Type: application/json" \
  -d '{
    "monthlyIncome": 300000,
    "monthlyExpenses": 320000,
    "housing_mortgage_rent": 100000,
    "housing_repairs": 10000,
    "utilities_energy_water": 30000,
    "utilities_phone": 10000,
    "food_groceries": 50000,
    "food_outing": 30000,
    "family_education": 20000,
    "family_support": 10000,
    "family_help": 5000,
    "health_medical": 15000,
    "health_fitness": 5000,
    "transport_loan": 20000,
    "transport_running": 15000,
    "debts_credit_cards": 0,
    "debts_other": 0,
    "fun_media": 0,
    "fun_hobbies": 0,
    "others_personal": 0,
    "others_misc": 0,
    "totalSavings": 100000,
    "totalInvestments": 0,
    "totalDebt": 500000,
    "emergencyFundMonths": 1
  }' | jq '.'

echo -e "\n\n================================"
echo "10. HAJJ SAVINGS - Quick Achievement Scenario"
echo "================================"

curl -X POST "${BASE_URL}/hajj" \
  -H "Content-Type: application/json" \
  -d '{
    "package": "Premium Package",
    "cost": 15000000,
    "targetYear": "2026",
    "monthlyContribution": 500000,
    "duration": 0,
    "expectedReturn": 0,
    "totalAtJourney": 0,
    "annualInflationRate": 0.08
  }' | jq '.'

echo -e "\n\n✅ All tests completed!"
echo "================================"