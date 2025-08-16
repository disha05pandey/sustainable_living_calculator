import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import json

app = Flask(__name__)
CORS(app)

DATA_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'data'))
CARBON_FACTORS_PATH = os.path.join(DATA_DIR, 'carbon_factors.csv')
TIPS_PATH = os.path.join(DATA_DIR, 'sustainability_tips.json')

# Load carbon factors
carbon_factors = pd.read_csv(CARBON_FACTORS_PATH)

# Load sustainability tips
with open(TIPS_PATH, 'r') as f:
    sustainability_tips = json.load(f)

def calculate_footprint(data):
    diet = data.get('diet', 'average')
    members = max(1, int(data.get('members', 1)))
    electricity = float(data.get('electricity', 0))
    natural_gas = float(data.get('natural_gas', 0))
    miles = float(data.get('miles', 0))

    # Food footprint (convert annual to monthly)
    diet_row = carbon_factors[(carbon_factors['category'] == 'food') & (carbon_factors['activity'] == diet)]
    if not diet_row.empty:
        food_factor = float(diet_row.iloc[0]['factor'])
    else:
        food_factor = 2.5  # fallback
    food_footprint = (food_factor * members) / 12

    # Energy footprint (convert annual to monthly)
    energy_footprint = (((electricity * 0.351) + (natural_gas * 5.3)) / 1000) / 12

    # Transportation footprint (convert annual to monthly)
    transport_footprint = ((miles * 0.304) / 1000) / 12

    breakdown = {
        'food': round(food_footprint, 2),
        'energy': round(energy_footprint, 2),
        'transportation': round(transport_footprint, 2)
    }
    total_footprint = round(sum(breakdown.values()), 2)
    per_capita = round(total_footprint / members, 2)

    # Find max category
    max_category = max(breakdown, key=breakdown.get)
    suggestion = sustainability_tips.get(max_category, ["Keep up the good work!"])[0]

    # Tree offset (monthly)
    trees_needed = int(total_footprint / (0.022 / 12))

    return {
        'total_footprint': total_footprint,
        'breakdown': breakdown,
        'per_capita': per_capita,
        'us_avg': round(16/12, 2),
        'trees_needed': trees_needed,
        'suggestion': suggestion
    }

@app.route('/calculate', methods=['POST'])
def calculate():
    try:
        data = request.get_json()
        result = calculate_footprint(data)
        result['catchy_phrase'] = f"It would take about {result['trees_needed']} trees to offset your monthly emissions!"
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0')
