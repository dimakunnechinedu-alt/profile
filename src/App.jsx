
import ProfileImage1 from './assets/team-image/copper.jpg'
import ProfileImage2 from './assets/team-image/team-1.jpg'
import ProfileImage3 from './assets/team-image/team-2.jpg'
import ProfileImage4 from './assets/team-image/team-3.jpg'
import ProfileImage5 from './assets/team-image/team-5.jpg'
import ProfileCard from './components/ProfileCard'

function App() {
  

  return (
    <>
     <h1 className='title'>The "Props"Challenge</h1>
     <section id='container'>
      <h2 className='subtitle'>Challenge 1: Profile Cards</h2>

      <article className='profilecardwrapper'>
        <ProfileCard
         img={ProfileImage1}
         firstname="chinedu"
         name="Chinedu Dim"
         role="frontend Developer"
         twitter="https://twitter.com/peterjones"
         linkedin="https://linkedin.com/in/peterjones"
         youtube="https://youtube.com/peterjones"
         contactLink="mailto"
        
        />
        <ProfileCard
         img={ProfileImage2}
         firstname="kate"
         name="Peter Jack"
         role="web Design"
         twitter="https://twitter.com/peterjack"
         linkedin="https://linkedin.com/in/peterjack"
         youtube="https://youtube.com/peterjack"
         contactLink="mailto"
        
        />
        <ProfileCard
         img={ProfileImage3}
         firstname="mike"
         name="Kate Jones"
         role="cyber Security"
         twitter="https://twitter.com/katejones"
         linkedin="https://linkedin.com/in/katejones"
         youtube="https://youtube.com/katejones"
         contactLink="mailto"
        
        />
        <ProfileCard
         img={ProfileImage4}
         firstname="da"
         name="Da jones"
         role="UI/UX Design"
         twitter="https://twitter.com/katejones"
         linkedin="https://linkedin.com/in/katejones"
         youtube="https://youtube.com/katejones"
         contactLink="mailto"
        
        />
        <ProfileCard
         img={ProfileImage5}
         firstname="cole"
         name="Fred mathew"
         role="web Design"
         twitter="https://twitter.com/katejones"
         linkedin="https://linkedin.com/in/katejones"
         youtube="https://youtube.com/katejones"
         contactLink="mailto"
        
        />

      </article>
     </section>
    </>
  )
}

export default App
