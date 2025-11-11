# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

puts "Clearing existing data..."
Match.destroy_all
Player.destroy_all

puts "Creating sample players..."
players = [
  Player.create!(name: "Rajesh Kumar"),
  Player.create!(name: "Priya Sharma"),
  Player.create!(name: "Amit Patel"),
  Player.create!(name: "Sneha Reddy")
]

puts "Creating sample matches..."
Match.create!(winner: players[0], loser: players[1])
Match.create!(winner: players[0], loser: players[2])
Match.create!(winner: players[1], loser: players[3])
Match.create!(winner: players[2], loser: players[3])
Match.create!(winner: players[0], loser: players[3])

puts "Seed data created successfully!"
puts "Players: #{Player.count}"
puts "Matches: #{Match.count}"
