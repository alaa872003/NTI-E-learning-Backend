import authRouter from "../modules/auth/auth.routes.js"
import userRouter from "../modules/users/user.routes.js"
import courseRouter from "../modules/course/course.route.js"
import lessonRouter from "../modules/lessons/lesson.route.js"
import enrollmentRouter from "../modules/enrollment/enrollment.route.js"



const routerHandler = async ( app , express ) => {

    app.use( express.json( ) )
    app.use("/auth" , authRouter )
    app.use( "/users" , userRouter  )
    app.use( "/courses" , courseRouter  )
    app.use( "/lessons" , lessonRouter  )
    app.use( "/enrollment" , enrollmentRouter  )


    app.use( "/{*any}"  , ( req , res ) =>{
        res.status(404).json({ message : "this Router is not found" })
    } )

}


export default routerHandler