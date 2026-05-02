from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

bookings = []

@app.route('/book', methods=['POST'])
def book_ticket():
    data = request.get_json()

    booking = {
        'name': data['name'],
        'movie': data['movie']
    }

    bookings.append(booking)

    return jsonify({
        'message': 'Ticket Booked Successfully',
        'booking': booking
    })

@app.route('/bookings', methods=['GET'])
def get_bookings():
    return jsonify(bookings)

if __name__ == '__main__':
    app.run(debug=True)