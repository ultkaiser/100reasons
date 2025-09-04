"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, ArrowLeft, ArrowRight, RotateCcw, Sparkles, Star } from "lucide-react"

const reasons = [
  "The way your eyes sparkle when you talk about your dreams",
  "How you steal my hoodies and make them smell like your perfume",
  "Your adorable little snort when you laugh too hard",
  "The way you dance in the kitchen while making coffee",
  "How you always save me the last bite of your favorite dessert",
  "Your sleepy voice when you call me 'babe' in the morning",
  "The way you scrunch your nose when you're concentrating",
  "How you get excited about finding the perfect avocado at the store",
  "Your terrible but endearing attempts at singing in the car",
  "The way you curl up like a little burrito when you're cold",
  "How you always know when I need a hug without me saying anything",
  "Your obsession with taking photos of every sunset we see together",
  "The way you make up silly voices for our future pets",
  "How you always let me have the good pillow",
  "Your incredible ability to find four-leaf clovers everywhere we go",
  "The way you get genuinely excited about new episodes of your shows",
  "How you always remember exactly how I like my coffee",
  "Your adorable bedhead that looks like you've been electrocuted",
  "The way you talk to plants like they're your children",
  "How you always know the perfect movie for any mood",
  "Your habit of collecting pretty rocks from every beach we visit",
  "The way you make grocery shopping feel like an adventure",
  "How you always share your fries even when you said you weren't hungry",
  "Your incredible talent for finding the coziest spots in any room",
  "The way you get protective over baby animals in documentaries",
  "How you always remember the anniversary of our first everything",
  "Your adorable way of mispronouncing words you've only read",
  "The way you make even doing laundry together feel romantic",
  "How you always know exactly what to order for both of us",
  "Your habit of leaving little love notes in my lunch",
  "The way you get genuinely excited about new flavors of ice cream",
  "How you always make sure I'm wearing my seatbelt",
  "Your incredible ability to make friends with every dog we meet",
  "The way you scrunch up your whole face when you smile really big",
  "How you always remember to ask about my day, even when yours was harder",
  "Your adorable way of getting lost in your own neighborhood",
  "The way you make up elaborate backstories for strangers we see",
  "How you always save room for dessert, no matter how full you are",
  "Your habit of stealing my french fries and claiming you're 'helping me eat healthier'",
  "The way you get irrationally excited about seasonal coffee flavors",
  "How you always know exactly what I'm thinking just by looking at me",
  "Your incredible talent for finding the perfect parking spot",
  "The way you make even waiting in line together feel special",
  "How you always remember which side of the bed I prefer",
  "Your adorable habit of talking in your sleep about random things",
  "The way you get genuinely concerned about fictional characters",
  "How you always make sure there's enough hot water left for my shower",
  "Your incredible ability to make any house feel like our home",
  "The way you celebrate the tiniest victories like they're huge wins",
  "How you always know the perfect song for every moment",
  "Your habit of collecting menus from every restaurant we love",
  "The way you make even assembling IKEA furniture feel like teamwork",
  "How you always remember to charge my phone when I forget",
  "Your adorable way of getting competitive about board games",
  "The way you make Sunday mornings feel like the most precious time",
  "How you always know exactly what comfort food I need",
  "Your incredible talent for making any outfit look effortlessly beautiful",
  "The way you get excited about trying new recipes together",
  "How you always make sure I have my keys before we leave",
  "Your habit of saving funny memes specifically to show me later",
  "The way you make even traffic jams bearable with your stories",
  "How you always remember which flowers are my favorites",
  "Your adorable way of getting sleepy during every movie we watch",
  "The way you make ordinary Tuesday nights feel like celebrations",
  "How you always know the perfect temperature for our apartment",
  "Your incredible ability to make me laugh when I'm being grumpy",
  "The way you get genuinely excited about new episodes of our shows",
  "How you always make sure I eat something when I'm stressed",
  "Your habit of leaving your hair ties everywhere like little love tokens",
  "The way you make even doing taxes together somehow romantic",
  "How you always remember to ask if I need anything from the store",
  "Your adorable way of getting lost in bookstores for hours",
  "The way you make every holiday feel magical, even the small ones",
  "How you always know exactly when I need space and when I need cuddles",
  "Your incredible talent for making friends wherever we go",
  "The way you get protective over me when I'm sick",
  "How you always remember the little things that make me happy",
  "Your habit of taking pictures of us doing the most mundane things",
  "The way you make even cleaning the house feel like we're a team",
  "How you always know the perfect time to surprise me with my favorite treat",
  "Your adorable way of getting excited about seasonal decorations",
  "The way you make every day feel like I'm living in a love story",
  "How you always believe in me, especially when I don't believe in myself",
  "Your incredible ability to turn any moment into a precious memory",
  "The way you love me exactly as I am, flaws and all",
  "How you make me feel like the luckiest person in the entire universe",
  "Your beautiful soul that makes every day brighter just by existing",
  "The way you've turned my life into the most beautiful love story",
  "How loving you has become my favorite thing in the whole world",
  "Your amazing heart that chose to love mine back",
  "The way you make forever feel like it's not nearly long enough",
  "How you are my person, my home, my everything, and my always",
  "Your love that has become the most beautiful part of my entire existence",
  "The way you make me believe in soulmates, fairy tales, and happily ever after",
  "How you are not just my girlfriend, but my best friend, my safe place, and my greatest love",
  "Your incredible ability to make me fall in love with you more deeply every single day",
  "The way you've made my heart your home and filled it with more love than I ever thought possible",
  "How you are my today, my tomorrow, my always, and my forever and ever",
  "Your love that has become the most precious gift I've ever received in my entire life",
  "The way you make me want to be the best version of myself for you and for us",
  "How you've shown me what true love really means and feels like",
  "Your beautiful heart that I promise to love, cherish, and protect for all eternity",
  "The way you are my everything, my always, my forever, and the love of my entire life",
  "How you make me believe that we were meant to find each other in this big, crazy world",
  "Your love that has become my favorite story, my greatest adventure, and my most treasured blessing",
  "The way you are my heart, my soul, my dreams, and my most beautiful reality all wrapped into one perfect person",
  "How you make me understand that this is what people write songs about, what poets dream of, and what love stories are made of",
  "Your incredible, beautiful, perfect love that makes me the happiest, luckiest, most grateful person alive, and I get to love you back for the rest of my life",
]

export default function ReasonsILoveYou() {
  const [currentReason, setCurrentReason] = useState(0)
  const [isStarted, setIsStarted] = useState(false)
  const [showReason, setShowReason] = useState(false)

  const startJourney = () => {
    setIsStarted(true)
    setTimeout(() => setShowReason(true), 500)
  }

  const nextReason = () => {
    if (currentReason < reasons.length - 1) {
      setShowReason(false)
      setTimeout(() => {
        setCurrentReason((prev) => prev + 1)
        setShowReason(true)
      }, 300)
    }
  }

  const prevReason = () => {
    if (currentReason > 0) {
      setShowReason(false)
      setTimeout(() => {
        setCurrentReason((prev) => prev - 1)
        setShowReason(true)
      }, 300)
    }
  }

  const restart = () => {
    setShowReason(false)
    setCurrentReason(0)
    setIsStarted(false)
  }

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <Heart
              key={i}
              className={`absolute text-pink-200 animate-pulse opacity-20 ${
                i % 4 === 0 ? "w-4 h-4" : i % 4 === 1 ? "w-6 h-6" : i % 4 === 2 ? "w-3 h-3" : "w-5 h-5"
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="text-center space-y-8 max-w-2xl relative z-10">
          <div className="space-y-6">
            <div className="relative">
              <Sparkles className="w-8 h-8 text-pink-400 absolute -top-4 -left-4 animate-pulse" />
              <Heart className="w-20 h-20 text-red-500 mx-auto animate-bounce" />
              <Sparkles className="w-6 h-6 text-pink-400 absolute -top-2 -right-6 animate-pulse" />
            </div>

            <h1 className="font-playfair text-5xl md:text-7xl font-bold bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 bg-clip-text text-transparent text-balance leading-tight">
              100 Reasons I Love You
            </h1>

            <div className="space-y-3">
              <p className="font-source-sans text-xl md:text-2xl text-rose-700 text-pretty font-medium">
                My Darling, My Heart, My Everything
              </p>
              <p className="font-source-sans text-lg text-rose-600 text-pretty max-w-lg mx-auto">
                A journey through all the ways you've made my world infinitely more beautiful, one precious reason at a
                time ✨
              </p>
            </div>
          </div>

          <Button
            onClick={startJourney}
            size="lg"
            className="font-source-sans text-xl px-12 py-8 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Begin Our Love Story
            <Heart className="w-6 h-6 ml-3 animate-pulse" />
          </Button>

          <p className="font-source-sans text-sm text-rose-500 italic">
            "In all the world, there is no heart for me like yours" 💕
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-red-50 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-pink-200 animate-pulse opacity-10 w-3 h-3"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-2xl space-y-8 relative z-10">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <Star className="w-4 h-4 text-pink-500" />
            <p className="font-source-sans text-lg text-rose-700 font-medium">
              Love Note {currentReason + 1} of {reasons.length}
            </p>
            <Star className="w-4 h-4 text-pink-500" />
          </div>
          <div className="w-full bg-pink-200 rounded-full h-3 shadow-inner">
            <div
              className="bg-gradient-to-r from-red-400 to-pink-500 h-3 rounded-full transition-all duration-700 ease-out shadow-sm"
              style={{ width: `${((currentReason + 1) / reasons.length) * 100}%` }}
            />
          </div>
          <p className="font-source-sans text-sm text-rose-500 italic">Each reason is a piece of my heart 💖</p>
        </div>

        <Card
          className={`transition-all duration-500 border-2 border-pink-200 shadow-xl bg-white/80 backdrop-blur-sm ${showReason ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        >
          <CardContent className="p-8 md:p-12 text-center space-y-8">
            <div className="flex justify-center items-center space-x-2">
              <Heart className="w-8 h-8 text-red-500 animate-pulse" />
              <Sparkles className="w-6 h-6 text-pink-400" />
              <Heart className="w-8 h-8 text-red-500 animate-pulse" />
            </div>
            <h2 className="font-playfair text-2xl md:text-4xl font-bold text-rose-800 text-balance leading-relaxed">
              "{reasons[currentReason]}"
            </h2>
            <div className="flex justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Heart key={i} className="w-4 h-4 text-pink-400 fill-current" />
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-between items-center">
          <Button
            onClick={prevReason}
            disabled={currentReason === 0}
            variant="outline"
            size="lg"
            className="font-source-sans bg-white/80 border-pink-300 text-rose-700 hover:bg-pink-50 disabled:opacity-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous Love
          </Button>

          <Button
            onClick={restart}
            variant="ghost"
            size="sm"
            className="font-source-sans text-rose-600 hover:text-rose-800 hover:bg-pink-100"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Start Over
          </Button>

          {currentReason < reasons.length - 1 ? (
            <Button
              onClick={nextReason}
              size="lg"
              className="font-source-sans bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white shadow-lg"
            >
              Next Love
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={restart}
              size="lg"
              className="font-source-sans bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg animate-pulse"
            >
              <Heart className="w-4 h-4 mr-2" />
              Forever & Always
            </Button>
          )}
        </div>

        {currentReason === reasons.length - 1 && (
          <Card className="border-2 border-red-300 bg-gradient-to-r from-red-50 to-pink-50 shadow-xl">
            <CardContent className="p-8 text-center space-y-4">
              <div className="flex justify-center space-x-2 mb-4">
                {[...Array(7)].map((_, i) => (
                  <Heart
                    key={i}
                    className="w-5 h-5 text-red-500 fill-current animate-pulse"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
              <h3 className="font-playfair text-2xl font-bold text-rose-800 mb-4">My Eternal Promise to You</h3>
              <p className="font-source-sans text-rose-700 text-pretty text-lg leading-relaxed">
                These 100 reasons are just the beginning, my love. Every sunrise brings new reasons to adore you, every
                moment we share adds another chapter to our beautiful story. You are my heart's home, my soul's
                companion, and my life's greatest blessing. I love you more than words could ever express, more than
                numbers could ever count, and more than time could ever measure.
              </p>
              <p className="font-source-sans text-rose-600 text-lg font-medium italic">
                Forever yours, always and completely 💕✨💖
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
