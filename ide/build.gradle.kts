plugins {
    id("java")
    id("org.jetbrains.kotlin.jvm") version "2.1.20"
    id("org.jetbrains.intellij.platform") version "2.13.1"
}

group = property("pluginGroup").toString()
version = property("pluginVersion").toString()

repositories {
    mavenCentral()

    intellijPlatform {
        defaultRepositories()
    }
}

// Java/Kotlin compatibility
kotlin {
    jvmToolchain(17)
}

dependencies {
    intellijPlatform {
        intellijIdeaCommunity(property("platformVersion").toString())

        pluginVerifier()
        zipSigner()
    }
}

intellijPlatform {
    pluginConfiguration {
        name = "帮你写"
        version = property("pluginVersion").toString()

        ideaVersion {
            sinceBuild = "241"
            untilBuild = "253.*"
        }
    }

    signing {
        certificateChain = providers.environmentVariable("CERTIFICATE_CHAIN")
        privateKey = providers.environmentVariable("PRIVATE_KEY")
        password = providers.environmentVariable("PRIVATE_KEY_PASSWORD")
    }

    publishing {
        token = providers.environmentVariable("PUBLISH_TOKEN")
    }

    pluginVerification {
        ides {
            recommended()
        }
    }
}

tasks {
    wrapper {
        gradleVersion = "9.4.1"
    }

    buildSearchableOptions {
        enabled = false
    }

    // --- Copy pre-built webview from ui/dist/ide/ ---
    // All webview source code now lives in ../ui/ and is built by Vite
    val uiDistDir = project.file("../ui/dist/ide")

    val copyWebview by registering(Copy::class) {
        from(uiDistDir)
        into(project.file("src/main/resources/webview"))
    }

    processResources {
        dependsOn(copyWebview)
    }
}
